export type CloudinaryUploadResult = {
  secure_url: string;
  public_id: string;
};

type CloudinarySignature = {
  timestamp: number;
  folder: string;
  signature: string;
  cloudName: string;
  apiKey: string;
};

function cloudinaryError(result: unknown) {
  if (
    typeof result === "object" &&
    result !== null &&
    "error" in result &&
    typeof result.error === "object" &&
    result.error !== null &&
    "message" in result.error &&
    typeof result.error.message === "string"
  ) {
    return result.error.message;
  }
  return "Cloudinary rejected the image upload.";
}

export async function uploadCloudinaryImage(file: File, category: string): Promise<CloudinaryUploadResult> {
  const signatureResponse = await fetch("/api/cloudinary/signature", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ category }),
  });
  if (!signatureResponse.ok) throw new Error("Could not authorize image upload.");
  const signature: CloudinarySignature = await signatureResponse.json();

  const uploadData = new FormData();
  uploadData.append("file", file);
  uploadData.append("timestamp", String(signature.timestamp));
  uploadData.append("folder", signature.folder);
  uploadData.append("api_key", signature.apiKey);
  uploadData.append("signature", signature.signature);

  const uploadResponse = await fetch(
    `https://api.cloudinary.com/v1_1/${signature.cloudName}/image/upload`,
    { method: "POST", body: uploadData },
  );
  const result: unknown = await uploadResponse.json();
  if (!uploadResponse.ok) throw new Error(cloudinaryError(result));

  if (
    typeof result !== "object" ||
    result === null ||
    !("secure_url" in result) ||
    typeof result.secure_url !== "string" ||
    !("public_id" in result) ||
    typeof result.public_id !== "string"
  ) {
    throw new Error("Cloudinary returned an invalid image upload response.");
  }

  return { secure_url: result.secure_url, public_id: result.public_id };
}
