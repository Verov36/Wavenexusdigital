import BlogArticle from "@/views/BlogArticle";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo/pages";
import { googleMapsArticle } from "@/lib/blog/google-maps";

const PATH = "/blog/not-showing-up-on-google-maps";

export const metadata = pageMetadata(PATH);

export default function Page() {
  return (
    <>
      <JsonLd path={PATH} />
      <BlogArticle article={googleMapsArticle} />
    </>
  );
}
