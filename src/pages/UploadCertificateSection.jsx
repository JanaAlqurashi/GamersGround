import { useRef } from "react";
import uplode from "../assets/uplode.png";

export const UploadCertificateSection = ({
  certificateType,
  handleUpload,
  certificateInfo,
  fileName,
  fileSize,
  isLoading
}) => {
  const fileInputRef = useRef(null);

  return (
    <div className="bg-neutral-100 p-6 rounded-2xl shadow-md max-w-md">

      {/* Title */}
      <h2 className="text-xl font-semibold mb-4">
        Upload Certificate
      </h2>

      {/* Upload Box */}
      <div
        onClick={() => fileInputRef.current.click()}
        className="border-2 border-dashed border-neutral-300 rounded-xl p-8 text-center cursor-pointer hover:bg-neutral-50 transition"
      >
        <div className="flex justify-center mb-3">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-neutral-200">
            <img src={uplode} alt="Upload" className="w-6" />
          </div>
        </div>

        <p className="text-blue-900 font-medium">
          Tap to upload certificate
        </p>

        <p className="text-sm text-neutral-500 mt-1">
          PDF or Image (Max 10MB)
        </p>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleUpload}
          className="hidden"
        />
      </div>

      {/* File Preview */}
      {fileName && (
        <div className="mt-4 flex items-center justify-between bg-white border border-neutral-200 rounded-xl p-3">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-neutral-200 rounded-md flex items-center justify-center">
              📄
            </div>

            <div>
              <p className="text-sm font-medium">{fileName}</p>
              <p className="text-xs text-neutral-500">{fileSize}</p>
            </div>
          </div>

          <button className="text-neutral-400 hover:text-black">
            ✕
          </button>
        </div>
      )}

      {/* Loading */}
      {isLoading && (
        <p className="mt-4 text-sm text-neutral-500">
          Extracting information...
        </p>
      )}

      {/* Extracted Info */}
      {certificateInfo && (
        <div className="mt-5 bg-white border border-neutral-200 rounded-xl p-4">

          <h3 className="font-semibold mb-2">
            Certificate Information
          </h3>

          <div className="text-sm text-neutral-700 space-y-1">
            <p><strong>Title:</strong> {certificateInfo.title}</p>
            <p><strong>Tournament:</strong> {certificateInfo.tournament}</p>
            <p><strong>Date:</strong> {certificateInfo.date}</p>
            <p><strong>Rank:</strong> {certificateInfo.rank}</p>
          </div>

        </div>
      )}

    </div>
  );
};

export default UploadCertificateSection;