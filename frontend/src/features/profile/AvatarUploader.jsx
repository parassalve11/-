"use client";

import { Camera, Loader2, Trash2 } from "lucide-react";
import { useRef, useState } from "react";

import { MAX_AVATAR_DATA_URL_LENGTH } from "../../lib/shared/index.js";

const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];
const OUTPUT_SIZE = 256;

// The picked file is resized and re-encoded in the browser before it is sent.
// A 4 MB phone photo becomes roughly 20 KB, which is what makes storing the
// picture inline on the account record reasonable at all.
function resizeToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const canvas = document.createElement("canvas");
      canvas.width = OUTPUT_SIZE;
      canvas.height = OUTPUT_SIZE;
      const context = canvas.getContext("2d");
      if (!context) {
        reject(new Error("This browser cannot process the image."));
        return;
      }

      // Cover-crop from the centre so portraits are not squashed.
      const side = Math.min(image.width, image.height);
      context.drawImage(
        image,
        (image.width - side) / 2,
        (image.height - side) / 2,
        side,
        side,
        0,
        0,
        OUTPUT_SIZE,
        OUTPUT_SIZE,
      );

      const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
      if (dataUrl.length > MAX_AVATAR_DATA_URL_LENGTH) {
        reject(new Error("That picture is too detailed to store. Try a simpler photo."));
        return;
      }
      resolve(dataUrl);
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("That file could not be read as an image."));
    };

    image.src = objectUrl;
  });
}

function initialsOf(name) {
  return (
    name
      ?.split(" ")
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "SW"
  );
}

function AvatarUploader({ user, isSaving = false, onChange, size = "lg" }) {
  const inputRef = useRef(null);
  const [error, setError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const busy = isProcessing || isSaving;
  const dimension = size === "sm" ? "h-14 w-14" : "h-20 w-20";

  async function pick(file) {
    setError("");
    if (!file) return;
    if (!ACCEPTED.includes(file.type)) {
      setError("Choose a JPEG, PNG, or WebP image.");
      return;
    }

    setIsProcessing(true);
    try {
      onChange(await resizeToDataUrl(file));
    } catch (resizeError) {
      setError(resizeError instanceof Error ? resizeError.message : "That picture could not be used.");
    } finally {
      setIsProcessing(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="relative shrink-0">
          {user.avatarDataUrl ? (
            <img
              alt=""
              className={`${dimension} rounded-3xl object-cover ring-1 ring-border`}
              src={user.avatarDataUrl}
            />
          ) : (
            <span
              className={`${dimension} grid place-items-center rounded-3xl bg-primary-soft text-[20px] font-extrabold text-primary`}
            >
              {initialsOf(user.name)}
            </span>
          )}
          <button
            aria-label="Change profile picture"
            className="tap absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground shadow-card disabled:opacity-60"
            disabled={busy}
            onClick={() => inputRef.current?.click()}
            type="button"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
          </button>
        </div>

        <div className="min-w-0">
          <p className="text-[13.5px] font-extrabold">Profile picture</p>
          <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground">
            Square works best. The image is resized on your phone before it is saved.
          </p>
          {user.avatarDataUrl && (
            <button
              className="tap mt-2 inline-flex items-center gap-1.5 rounded-xl bg-muted px-2.5 py-1.5 text-[11.5px] font-bold text-muted-foreground disabled:opacity-50"
              disabled={busy}
              onClick={() => onChange(null)}
              type="button"
            >
              <Trash2 className="h-3.5 w-3.5" /> Remove
            </button>
          )}
        </div>
      </div>

      <input
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        onChange={(event) => pick(event.target.files?.[0])}
        ref={inputRef}
        type="file"
      />
      {error && (
        <p className="mt-3 rounded-2xl bg-destructive-soft px-3 py-2 text-[12px] text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export { AvatarUploader, initialsOf };
