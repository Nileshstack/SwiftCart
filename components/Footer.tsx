"use client";

export default function Footer() {
  return (
    <footer className="mt-12 border-t bg-background">
      <div className="max-w-6xl mx-auto px-4 py-6 text-center space-y-1">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()}{" "}
          <span className="font-medium text-foreground">
            SwiftCart
          </span>{" "}-All rights reserved.
        </p>
      </div>
    </footer>
  );
}