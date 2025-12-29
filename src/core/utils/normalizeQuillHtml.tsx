"use client";
type BulletListProps = {
  content: string | undefined | null;
};

export default function BulletList({ content }: BulletListProps) {
  if (!content) return null;

  if (content.includes("<ul")) {
    return <div dangerouslySetInnerHTML={{ __html: content }} />;
  }

  let items = [];

  if (content.includes("<p")) {
    items = content
      .replace(/<\/p>/g, "")
      .split("<p>")
      .map((i) => i.replace(/<br\s*\/?>/g, "").trim())
      .filter((i) => i);
  } else {
    items = content
      .split("\n")
      .map((i) => i.trim())
      .filter((i) => i);
  }

  if (!items.length) return null;

  return (
    <ul className="list-disc pl-6 text-gray-500 text-[16px] space-y-1">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}
