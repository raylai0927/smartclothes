// src/pages/Upload.jsx
import React, { useState } from "react";
import { uploadImages } from "../api";

export default function Upload() {
  const [files, setFiles] = useState([]);
  const [results, setResults] = useState([]);

  const handleFiles = e => {
    setFiles(Array.from(e.target.files));
  };

  const handleUpload = async () => {
    try {
      const res = await uploadImages(files);
      setResults(res);
    } catch (err) {
      alert("上傳失敗：" + err.message);
    }
  };

  return (
    <div className="space-y-4 p-4">
      <input type="file" multiple onChange={handleFiles} />
      <button
        onClick={handleUpload}
        disabled={!files.length}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        上傳並分析
      </button>

      <div className="mt-6 space-y-4">
        {results.map((r, i) => {
          const url = `${process.env.REACT_APP_API_BASE.replace(
            "/api/v1",
            ""
          )}/uploaded_images/${r.stored}`;
          return (
            <div key={i} className="border p-2 rounded">
              <p>
                原檔名: {r.original} → 存檔名: {r.stored}
              </p>
              <img src={url} alt={r.original} className="w-40 h-auto mt-2" />
              <pre className="mt-2 bg-gray-100 p-2 rounded text-sm">
                {JSON.stringify(r.info, null, 2)}
              </pre>
            </div>
          );
        })}
      </div>
    </div>
  );
}
