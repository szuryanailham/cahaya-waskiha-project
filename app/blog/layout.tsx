import Navbar from "../navbar";

export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  return (
    <>
      <Navbar activePage="blog" />
      {children}
    </>
  );
}
