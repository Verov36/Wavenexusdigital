import BlogArticle from "@/views/BlogArticle";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo/pages";
import { whiteboardArticle } from "@/lib/blog/whiteboard";

const PATH = "/blog/whiteboard-dispatch-cost";

export const metadata = pageMetadata(PATH);

export default function Page() {
  return (
    <>
      <JsonLd path={PATH} />
      <BlogArticle article={whiteboardArticle} />
    </>
  );
}
