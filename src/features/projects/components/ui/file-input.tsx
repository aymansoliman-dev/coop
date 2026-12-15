import {
  FileUpload,
  FileUploadDropzone,
  FileUploadList,
  FileUploadItem,
  FileUploadItemPreview,
  FileUploadItemDelete,
} from "@/shared/components/ui/file-upload";
import { ImagePlusIcon, XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/shared/components/ui/tooltip";
import { cn } from "cn";

export function FileInput({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const [files, setFiles] = useState<File[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!inputRef.current) return;

    const transfer = new DataTransfer();
    files.forEach((file) => transfer.items.add(file));
    inputRef.current.files = transfer.files;
  }, [files]);

  return (
    <>
      <Tooltip>
        <TooltipTrigger>
          <FileUpload
            maxFiles={1}
            replaceOnSelect
            maxSize={5 * 1024 * 1024}
            accept="image/jpeg,image/jpg,image/png,image/avif,image/svg+xml,image/gif"
            className={cn(
              className,
              "hover:grayscale! transition-all duration-500 hover:**:data-[slot=file-upload-preview]:opacity-25 **:transition-all",
            )}
            value={files}
            onValueChange={setFiles}
          >
            <FileUploadDropzone
              className={`w-full rounded-lg overflow-hidden flex flex-row cursor-pointer p-0 ${files.length === 1 || name === "logo" ? "border-none" : ""}`}
            >
              <Image
                src="https://avatar.vercel.sh/shadcn1"
                alt="Photo"
                fill
                className="object-cover grayscale dark:brightness-20 block"
              />
              <div
                className={`flex items-center justify-center z-10 w-full h-full bg-input! dark:bg-input/30 ${files.length === 1 ? "opacity-0 hover:opacity-60 transition-all duration-500" : ""}`}
              >
                <ImagePlusIcon className="size-3/5" strokeWidth={1} />
              </div>
              <FileUploadList className="absolute inset-0 h-full">
                {files.map((file) => (
                  <FileUploadItem
                    key={file.name}
                    value={file}
                    className="p-0 h-full w-full border-none static"
                  >
                    <FileUploadItemPreview className="size-24 [&>svg]:size-12 h-full w-full border-none rounded-md" />
                    <FileUploadItemDelete
                      className="absolute top-0 left-0 z-10 h-fit p-0 rounded-md bg-foreground text-background"
                      onClick={(e) => e.stopPropagation()}
                      render={<XIcon size={18} />}
                    />
                  </FileUploadItem>
                ))}
              </FileUploadList>
            </FileUploadDropzone>
          </FileUpload>

          <input
            ref={inputRef}
            type="file"
            name={name}
            accept="image/*"
            className="hidden"
            tabIndex={-1}
            aria-hidden="true"
          />
        </TooltipTrigger>
        <TooltipContent className={`${files.length === 1 ? "hidden" : ""}`}>
          {name.charAt(0).toUpperCase().concat(name.slice(1))}
        </TooltipContent>
      </Tooltip>
    </>
  );
}
