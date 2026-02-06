import { useCallback, useState } from 'react';
import { Upload, X, FileText, Image, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { validateFile } from '@/utils/validation';
import { DocumentFile } from '@/types/registration';

interface FileUploadProps {
  label: string;
  value: DocumentFile;
  onChange: (file: DocumentFile) => void;
  accept?: string;
  maxSizeMB?: number;
  error?: string;
  required?: boolean;
}

const FileUpload = ({
  label,
  value,
  onChange,
  accept = '.jpg,.jpeg,.png,.pdf',
  maxSizeMB = 5,
  error,
  required,
}: FileUploadProps) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadError, setUploadError] = useState<string>('');

  const handleFile = useCallback((file: File) => {
    const validation = validateFile(file, maxSizeMB);
    
    if (!validation.valid) {
      setUploadError(validation.error || 'Invalid file');
      return;
    }

    setUploadError('');

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      onChange({
        file,
        preview: e.target?.result as string,
        uploadProgress: 0,
        uploaded: false,
      });

      // Simulate upload progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          onChange({
            file,
            preview: e.target?.result as string,
            uploadProgress: 100,
            uploaded: true,
          });
        } else {
          onChange({
            file,
            preview: e.target?.result as string,
            uploadProgress: Math.min(progress, 99),
            uploaded: false,
          });
        }
      }, 200);
    };
    reader.readAsDataURL(file);
  }, [maxSizeMB, onChange]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, [handleFile]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  }, [handleFile]);

  const handleRemove = useCallback(() => {
    onChange({
      file: null,
      preview: '',
      uploadProgress: 0,
      uploaded: false,
    });
    setUploadError('');
  }, [onChange]);

  const displayError = uploadError || error;
  const isPdf = value.file?.type === 'application/pdf';
  const isImage = value.file?.type.startsWith('image/');

  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>

      {!value.file ? (
        // Upload Zone
        <div
          className={cn(
            'upload-zone text-center cursor-pointer',
            dragActive && 'upload-zone-active',
            displayError && 'border-destructive'
          )}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => document.getElementById(`file-${label}`)?.click()}
        >
          <input
            id={`file-${label}`}
            type="file"
            accept={accept}
            onChange={handleChange}
            className="hidden"
          />
          <Upload className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
          <p className="text-sm font-medium text-foreground mb-1">
            Drag & drop or click to upload
          </p>
          <p className="text-xs text-muted-foreground">
            JPG, PNG or PDF (max {maxSizeMB}MB)
          </p>
        </div>
      ) : (
        // Preview Zone
        <div className="border rounded-xl p-4 bg-card">
          <div className="flex items-start gap-4">
            {/* Preview Thumbnail */}
            <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-muted flex items-center justify-center">
              {isImage ? (
                <img
                  src={value.preview}
                  alt={label}
                  className="w-full h-full object-cover"
                />
              ) : isPdf ? (
                <FileText className="w-8 h-8 text-destructive" />
              ) : (
                <Image className="w-8 h-8 text-muted-foreground" />
              )}
            </div>

            {/* File Info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {value.file.name}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {(value.file.size / 1024 / 1024).toFixed(2)} MB
              </p>

              {/* Upload Progress */}
              {!value.uploaded && (
                <div className="mt-3">
                  <Progress value={value.uploadProgress} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    Uploading... {Math.round(value.uploadProgress)}%
                  </p>
                </div>
              )}

              {value.uploaded && (
                <p className="text-xs text-success mt-2 font-medium">
                  ✓ Upload complete
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  document.getElementById(`file-${label}`)?.click();
                }}
                className="h-8 w-8"
                title="Replace file"
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handleRemove}
                className="h-8 w-8 text-destructive hover:text-destructive"
                title="Remove file"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Hidden input for replace functionality */}
          <input
            id={`file-${label}`}
            type="file"
            accept={accept}
            onChange={handleChange}
            className="hidden"
          />
        </div>
      )}

      {displayError && (
        <p className="text-xs text-destructive animate-in fade-in slide-in-from-top-1">
          {displayError}
        </p>
      )}
    </div>
  );
};

export default FileUpload;
