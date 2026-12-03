import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ಕನ್ನಡ ಪುಟ (Kannada Page) | Ullas Karanth",
  description: "Information in Kannada about Dr. K. Ullas Karanth and his wildlife conservation work.",
};

export default function KannadaPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-primary border-b pb-4">ಕನ್ನಡ ಪುಟ (Kannada Page)</h1>

      <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
        <p>
          ಈ ವೆಬ್‌ಸೈಟ್ ಡಾ. ಕೆ. ಉಲ್ಲಾಸ್ ಕಾರಂತ ಅವರ ಬಗ್ಗೆ ಮಾಹಿತಿಯನ್ನು ಒದಗಿಸುತ್ತದೆ. ಅವರು ಪ್ರಸಿದ್ಧ ವನ್ಯಜೀವಿ ವಿಜ್ಞಾನಿ. ಹುಲಿಗಳು ಮತ್ತು ಇತರ ದೊಡ್ಡ ಮಾಂಸಾಹಾರಿ ಪ್ರಾಣಿಗಳ ಸಂರಕ್ಷಣೆಯಲ್ಲಿ ಅವರು ಪ್ರಮುಖ ಪಾತ್ರ ವಹಿಸಿದ್ದಾರೆ.
        </p>
        <p>
          ವನ್ಯಜೀವಿ ವಿಜ್ಞಾನದಲ್ಲಿ ಅವರ ಕೊಡುಗೆ ಅಪಾರ. ಅವರು ಅನೇಕ ಪುಸ್ತಕಗಳನ್ನು ಮತ್ತು ವೈಜ್ಞಾನಿಕ ಲೇಖನಗಳನ್ನು ಬರೆದಿದ್ದಾರೆ. ಅವರ ಸಂಶೋಧನೆಗಳು ಅಂತರರಾಷ್ಟ್ರೀಯ ಮಟ್ಟದಲ್ಲಿ ಮನ್ನಣೆ ಗಳಿಸಿವೆ.
        </p>
        <p>
          ಡಾ. ಕಾರಂತ ಅವರು ಸೆಂಟರ್ ಫಾರ್ ವೈಲ್ಡ್‌ಲೈಫ್ ಸ್ಟಡೀಸ್‌ನ ಸ್ಥಾಪಕರು. ಅವರು ಭಾರತದಲ್ಲಿ ಹುಲಿ ಸಂರಕ್ಷಣೆಗೆ ಹೊಸ ಆಯಾಮ ನೀಡಿದ್ದಾರೆ. ಅವರ ಕಾರ್ಯವೈಖರಿ ಮತ್ತು ಬದ್ಧತೆ ಯುವ ವಿಜ್ಞಾನಿಗಳಿಗೆ ಸ್ಫೂರ್ತಿದಾಯಕವಾಗಿದೆ.
        </p>
        <p>
          ಹೆಚ್ಚಿನ ಮಾಹಿತಿಗಾಗಿ ದಯವಿಟ್ಟು ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ. ಈ ಪುಟವು ನಿರ್ಮಾಣ ಹಂತದಲ್ಲಿದೆ. ಶೀಘ್ರದಲ್ಲೇ ಹೆಚ್ಚಿನ ವಿವರಗಳನ್ನು ಸೇರಿಸಲಾಗುವುದು.
        </p>
      </div>
    </div>
  );
}
