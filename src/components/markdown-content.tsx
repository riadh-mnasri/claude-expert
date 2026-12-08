import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="prose prose-neutral dark:prose-invert max-w-none break-words prose-headings:scroll-mt-24 prose-headings:font-semibold prose-pre:rounded-xl prose-pre:border prose-pre:border-border prose-pre:bg-secondary/40 prose-code:before:content-none prose-code:after:content-none prose-table:text-sm">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          table: ({ node, ...props }) => (
            void node,
            <div className="-mx-1 overflow-x-auto px-1" tabIndex={0}>
              <table {...props} />
            </div>
          ),
          pre: ({ node, ...props }) => (void node, <pre {...props} className={`${props.className ?? ""} overflow-x-auto`} />),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
