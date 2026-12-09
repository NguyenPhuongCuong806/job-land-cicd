import Link from "next/link";

export default function NotFound() {
    return (
        <div style={{
            display: "flex", justifyContent: "center",
            alignItems: "center", flexDirection: "column"
        }}>
            <h2>Not Found</h2>
            <p>This page could not be found.</p>
            <Link href="/">Return Home</Link>
        </div>
    )
}