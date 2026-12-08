import clsx from "clsx";
import type { ReactNode } from "react";
import { Sidebar } from "../Sidebar";
import "./Layout.scss";

type LayoutProps = { className?: string; children: ReactNode };

export function Layout({ className, children }: LayoutProps) {
    return (
        <div className={clsx("layout", className)}>
            <Sidebar />
            <main className="layout__main">{children}</main>
        </div>
    );
}
