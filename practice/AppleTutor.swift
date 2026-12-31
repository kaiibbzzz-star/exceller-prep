import Foundation
import FoundationModels

struct Request: Decodable {
    let instructions: String
    let prompt: String
    let review: String?
}

@available(macOS 26.0, *)
func feedbackSchema() throws -> GenerationSchema {
    typealias Schema = DynamicGenerationSchema
    let mark = Schema(type: Int.self, guides: [.range(0...3)])
    var fields: [Schema.Property] = [
            .init(name:"coverage", description:"Task requirements covered. 0 unrelated, 1 few, 2 most, 3 all.", schema:mark),
            .init(name:"organisation", description:"Structure and logical flow from 0 to 3.", schema:mark),
            .init(name:"language", description:"Grammar and vocabulary from 0 to 3.", schema:mark)
        ]
    fields.append(.init(name:"observation", description:"One specific thing the learner communicated, in one short sentence.", schema:Schema(type:String.self)))
    fields.append(.init(name:"nextStep", description:"One actionable suggestion with a brief example. Keep the meaning and avoid unsupported factual claims.", schema:Schema(type:String.self)))
    return try GenerationSchema(root:Schema(name:"Feedback",properties:fields),dependencies:[])
}

@main
struct AppleTutor {
    static func reply(_ field: String, _ value: String) {
        if let data = try? JSONEncoder().encode([field: value]) {
            FileHandle.standardOutput.write(data)
        }
    }

    static func main() async {
        guard #available(macOS 26.0, *) else {
            reply("error", "On-device chat requires macOS 26 or later.")
            return
        }
        if CommandLine.arguments.contains("--transcribe") {
            do {
                let text = try await transcript(FileHandle.standardInput.readDataToEndOfFile())
                if text.isEmpty { reply("error", "No words recognised. Record again or type a transcript.") }
                else { reply("text", text) }
            } catch ReviewError.missingSpeech {
                reply("error", "English speech recognition is not installed. Type a transcript for feedback.")
            } catch {
                reply("error", "Local transcription failed. Record again or type a transcript.")
            }
            return
        }
        let model = SystemLanguageModel.default
        switch model.availability {
        case .unavailable(.appleIntelligenceNotEnabled):
            reply("error", "Turn on Apple Intelligence in System Settings, then check again.")
        case .unavailable(.modelNotReady):
            reply("error", "The on-device model is still getting ready. Check again after it downloads.")
        case .unavailable(.deviceNotEligible):
            reply("error", "This Mac does not support Apple Intelligence.")
        case .available:
            if CommandLine.arguments.contains("--check") {
                reply("status", "available")
                return
            }
            do {
                let data = FileHandle.standardInput.readDataToEndOfFile()
                let request = try JSONDecoder().decode(Request.self, from: data)
                let session = LanguageModelSession(model: model, instructions: request.instructions)
                if request.review != nil {
                    let result = try await session.respond(to: request.prompt, schema: try feedbackSchema(),
                        options: GenerationOptions(temperature: 0.1, maximumResponseTokens: 400))
                    FileHandle.standardOutput.write(Data(result.content.jsonString.utf8))
                    return
                }
                let options = GenerationOptions(temperature: 0.25, maximumResponseTokens: 850)
                let response = try await session.respond(to: request.prompt, options: options)
                reply("answer", response.content)
            } catch {
                reply("error", "Apple Intelligence could not complete the request. Try a shorter response or try again.")
            }
        default:
            reply("error", "Apple Intelligence is unavailable on this Mac.")
        }
    }
}
