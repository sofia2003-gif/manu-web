"use client"

import { CodeBlock } from "@/components/code-block"
// @ts-ignore
import { useMDXComponent } from "next-contentlayer/hooks"

interface MDXProps {
  code: string
}

const components = {
  pre: ({ children, ...props }: any) => {
    const code = children?.props?.children || ""
    const className = children?.props?.className || ""
    const language = className.replace("language-", "") || "bash"

    return <CodeBlock code={code} language={language} />
  },
  code: ({ children, className, ...props }: any) => {
    if (className) {
      return (
        <code className={className} {...props}>
          {children}
        </code>
      )
    }
    return (
      <code className="font-mono text-sm bg-muted px-1 py-0.5 rounded" {...props}>
        {children}
      </code>
    )
  },
}

export function MDX({ code }: MDXProps) {
  try {
    const Component = useMDXComponent(code)
    return <Component components={components} />
  } catch (e) {
    return <div>Error cargando contenido</div>
  }
}
