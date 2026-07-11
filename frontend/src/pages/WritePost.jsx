import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import EditorHeader from "@/components/write/EditorHeader";
import CoverImageUploader from "@/components/write/CoverImageUploader";
import TitleInput from "@/components/write/TitleInput";
import MarkdownEditor from "@/components/write/MarkdownEditor";
import TagSelector from "@/components/write/TagSelector";
import PublishActions from "@/components/write/PublishActions";
import EditorPreview from "@/components/editor/EditorPreview";
import { usePostStore } from "@/store/postStore";
import { toast } from "@/store/toastStore";

const DEFAULT_BODY = `## Introduction

Write your introduction here. This editor supports Markdown syntax.

## Getting Started

Start writing your article. Use the toolbar to format text.

> This is a blockquote. Use it to highlight a key insight.

- First list item
- Second list item
- Third list item

\`\`\`javascript
// Code block example
const greet = (name) => {
  return \`Hello, \${name}!\`;
};

console.log(greet("World"));
\`\`\`

## Conclusion

Wrap up your article with a conclusion that ties everything together.
`;

const WritePost = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState(DEFAULT_BODY);
  const [coverImage, setCoverImage] = useState(null); // preview URL
  const [coverFile, setCoverFile] = useState(null); // File for upload
  const [tags, setTags] = useState([]);
  const [mode, setMode] = useState("write");
  const [submitting, setSubmitting] = useState(false);

  const publishRef = useRef(null);
  const navigate = useNavigate();
  const createPost = usePostStore((s) => s.createPost);

  const isDirty = !!(title || body !== DEFAULT_BODY || tags.length || coverImage);

  const scrollToPublish = () => {
    setMode("write");
    setTimeout(() => publishRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  const handleSubmit = async (isPublished) => {
    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }
    if (!body.trim()) {
      toast.error("Content is required");
      return;
    }

    setSubmitting(true);

    // Auto-generate excerpt from the first non-heading paragraph
    const firstPara = body
      .split("\n")
      .map((l) => l.trim())
      .find((l) => l.length > 30 && !l.startsWith("#") && !l.startsWith(">") && !l.startsWith("-"));

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("content", body);
    formData.append("isPublished", String(isPublished));
    if (firstPara) formData.append("excerpt", firstPara.substring(0, 200));
    if (coverFile) formData.append("coverImage", coverFile);
    if (tags.length > 0) formData.append("tags", JSON.stringify(tags.map((t) => t._id)));

    const result = await createPost(formData);
    setSubmitting(false);

    if (result.success) {
      toast.success(isPublished ? "Post published!" : "Draft saved!");
      navigate(`/article/${result.post.slug}`);
    } else {
      toast.error(result.message ?? "Failed to save post");
    }
  };

  const handleCoverChange = (urlOrNull) => {
    setCoverImage(urlOrNull);
    if (!urlOrNull) setCoverFile(null);
  };

  const handleCoverFile = (file) => {
    setCoverFile(file);
    setCoverImage(file ? URL.createObjectURL(file) : null);
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-white flex flex-col">
      {/* Sticky top bar */}
      <EditorHeader mode={mode} setMode={setMode} isDirty={isDirty} onPublish={scrollToPublish} />

      {/* Editor column */}
      <div className="flex-1 w-full max-w-205 mx-auto px-4 sm:px-8 py-8">
        {mode === "write" ? (
          <>
            {/* Cover image */}
            <CoverImageUploader coverImage={coverImage} onChange={handleCoverChange} onFileChange={handleCoverFile} />

            {/* Title */}
            <TitleInput value={title} onChange={setTitle} />

            {/* Toolbar + body */}
            <MarkdownEditor value={body} onChange={setBody} />

            {/* Tags */}
            <TagSelector tags={tags} setTags={setTags} />

            {/* Publish settings */}
            <PublishActions
              ref={publishRef}
              title={title}
              tags={tags}
              onPublish={() => handleSubmit(true)}
              onSaveDraft={() => handleSubmit(false)}
              submitting={submitting}
            />
          </>
        ) : (
          /* Preview */
          <EditorPreview title={title} body={body} tags={tags} />
        )}
      </div>
    </div>
  );
};

export default WritePost;
