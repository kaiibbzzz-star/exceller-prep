import Foundation
import Speech
import AVFoundation

@available(macOS 26.0, *)
func transcript(_ data: Data) async throws -> String {
    let installed = await SpeechTranscriber.installedLocales
    let english = installed.filter { $0.language.languageCode?.identifier == "en" }
    guard let locale = english.first(where: { $0.region?.identifier == "IN" }) ?? english.first else {
        throw ReviewError.missingSpeech
    }
    let module = SpeechTranscriber(locale: locale, preset: .transcription)
    let analyzer = SpeechAnalyzer(modules: [module])
    // Browser sends signed little-endian mono PCM at 16 kHz.
    let format = AVAudioFormat(commonFormat: .pcmFormatInt16, sampleRate: 16000, channels: 1, interleaved: false)!
    let frames = AVAudioFrameCount(data.count / 2)
    guard frames > 0, let buffer = AVAudioPCMBuffer(pcmFormat: format, frameCapacity: frames) else {return ""}
    buffer.frameLength = frames
    _ = data.copyBytes(to: UnsafeMutableBufferPointer(start:buffer.int16ChannelData![0], count:Int(frames)))
    let input = AsyncStream<AnalyzerInput> { continuation in
        continuation.yield(AnalyzerInput(buffer: buffer))
        continuation.finish()
    }
    let reader = Task {
        var parts = [String]()
        for try await result in module.results where result.isFinal {
            parts.append(String(result.text.characters).trimmingCharacters(in: .whitespacesAndNewlines))
        }
        return parts.joined(separator:" ").trimmingCharacters(in:.whitespacesAndNewlines)
    }
    do {
        if let end = try await analyzer.analyzeSequence(input) {
            try await analyzer.finalizeAndFinish(through: end)
        } else {
            await analyzer.cancelAndFinishNow()
        }
        return try await reader.value
    } catch {
        reader.cancel()
        await analyzer.cancelAndFinishNow()
        throw error
    }
}
enum ReviewError: Error { case missingSpeech }
