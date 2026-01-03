"use client";
import Breadcrumb from "@/components/Breadcrump";
import Main from "@/components/Main";
import Sidebar from "@/components/sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Sidebar />

      <Main>
        <Breadcrumb />
        {children}
      </Main>
    </>
  );
}
