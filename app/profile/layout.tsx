"use client";
import Sidebar from "@/components/sidebar";
import Main from "@/components/Main";
import Search from "@/components/Search";
import Breadcrumb from "@/components/Breadcrump";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Sidebar />
      <Main>
        <Search />
        <Breadcrumb />
        {children}
      </Main>
    </>
  );
}
