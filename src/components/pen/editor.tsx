// components/EditorHtml.tsx
"use client";

import Editor from "@monaco-editor/react";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import HtmlIcon from "@/assets/html.svg";
import CssIcon from "@/assets/css.svg";
import JsIcon from "@/assets/js.svg";
import SettingIcon from "@/assets/settings.svg";
import FlechaIcon from "@/assets/flecha.svg";
import { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";

export const EditorHtml = () => {
  const [html, setHtml] = useState("");
  const [css, setCss] = useState("");
  const [js, setJs] = useState("");
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const listener = (event: MessageEvent) => {
      if (event.data.type === "iframe-log") {
        console.log("IFRAME:", ...event.data.args);
      }
    };

    window.addEventListener("message", listener);
    return () => window.removeEventListener("message", listener);
  }, []);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!doc) return;

    // HTML + CSS
    doc.documentElement.innerHTML = `
      <html>
        <head>
          <style>${css}</style>
        </head>
        <body>
          ${html}
        </body>
      </html>
    `;

    // Inyectar JS (aquí SÍ funciona)
    const scriptEl = doc.createElement("script");
    scriptEl.type = "text/javascript";
    scriptEl.innerHTML = `
      // Bridge de consola
      console.log = (...args) => {
        window.parent.postMessage(
          { type: "iframe-log", args: args },
          "*"
        );
      };
      
      ${js}
    `;
    doc.body.appendChild(scriptEl);
  }, [html, css, js]);

  return (
    <>
      <div className="" style={{ height: "calc( 100vh - 4.5rem)" }}>
        <div className="h-[22.5rem] overflow-hidden border-t-1 border-b-1 border-[#2d2d2d] rounded-none">
          <ResizablePanelGroup direction="horizontal" className="ps-3.5">
            {/* Panel HTML */}
            <ResizablePanel
              defaultSize={33}
              className="bg-[#1d1e22] border border-[#2d2d2d]"
            >
              <div className="h-full">
                <div className="mb-1 flex items-center justify-between">
                  <div className="flex gap-3 items-center w-fit border-t-[3px] border-[#34363e] px-2">
                    <HtmlIcon className="w-[20px] h-[20px]"></HtmlIcon>
                    <h2 className="font-bold text-[20px] text-[#aaaebc]">
                      HTML
                    </h2>
                  </div>

                  <div className="flex gap-2 pe-3">
                    <Button size="button_1" variant="button_1" className="h-5">
                      <SettingIcon className="!w-[10px] !h-[10px]"></SettingIcon>
                    </Button>
                    <Button size="button_1" variant="button_1" className="h-5">
                      <FlechaIcon className="!w-[10px] !h-[10px]"></FlechaIcon>
                    </Button>
                  </div>
                </div>

                <Editor
                  value={html}
                  onChange={(value) => setHtml(value || "")}
                  className="border-b-1 border-[#34363e]"
                  height="86%"
                  language="html"
                  theme="vs-dark"
                  options={{
                    fontSize: 14,
                    minimap: { enabled: false },
                    automaticLayout: true,
                    lineNumbersMinChars: 2,
                  }}
                />
              </div>
            </ResizablePanel>

            {/* Border  */}
            <ResizableHandle className="bg-[#1c1c1c] w-3" />

            {/* Panel HTML */}
            <ResizablePanel
              defaultSize={33}
              className="bg-[#1d1e22] border border-[#2d2d2d]"
            >
              <div className="h-full">
                <div className="mb-1 flex items-center justify-between">
                  <div className="flex gap-3 items-center w-fit border-t-[3px] border-[#34363e] px-2">
                    <CssIcon className="w-[20px] h-[20px]"></CssIcon>
                    <h2 className="font-bold text-[20px] text-[#aaaebc]">
                      CSS
                    </h2>
                  </div>
                  <div className="flex gap-2 pe-3">
                    <Button size="button_1" variant="button_1" className="h-5">
                      <SettingIcon className="!w-[10px] !h-[10px]"></SettingIcon>
                    </Button>
                    <Button size="button_1" variant="button_1" className="h-5">
                      <FlechaIcon className="!w-[10px] !h-[10px]"></FlechaIcon>
                    </Button>
                  </div>
                </div>

                <Editor
                  value={css}
                  onChange={(value) => setCss(value || "")}
                  className="border-b-1 border-[#34363e]"
                  height="86%"
                  language="css"
                  theme="vs-dark"
                  options={{
                    fontSize: 14,
                    minimap: { enabled: false },
                    automaticLayout: true,
                    lineNumbersMinChars: 2,
                  }}
                />
              </div>
            </ResizablePanel>

            {/* Border  */}
            <ResizableHandle className="bg-[#1c1c1c] w-3" />

            {/* Panel HTML */}
            <ResizablePanel
              defaultSize={33}
              className="bg-[#1d1e22] border border-[#2d2d2d]"
            >
              <div className="h-full">
                <div className="mb-1 flex items-center justify-between">
                  <div className="flex gap-3 items-center w-fit border-t-[3px] border-[#34363e] px-2">
                    <JsIcon className="w-[20px] h-[20px]"></JsIcon>
                    <h2 className="font-bold text-[20px] text-[#aaaebc]">JS</h2>
                  </div>

                  <div className="flex gap-2 pe-3">
                    <Button size="button_1" variant="button_1" className="h-5">
                      <SettingIcon className="!w-[10px] !h-[10px]"></SettingIcon>
                    </Button>
                    <Button size="button_1" variant="button_1" className="h-5">
                      <FlechaIcon className="!w-[10px] !h-[10px]"></FlechaIcon>
                    </Button>
                  </div>
                </div>

                <Editor
                  value={js}
                  onChange={(value) => setJs(value || "")}
                  className="border-b-1 border-[#34363e]"
                  height="86%"
                  language="javascript"
                  theme="vs-dark"
                  options={{
                    fontSize: 14,
                    minimap: { enabled: false },
                    automaticLayout: true,
                    lineNumbersMinChars: 2,
                  }}
                />
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
        <div
          className="bg-white boder border-red-600"
          style={{ height: "calc(100vh - 27rem)" }}
        >
          <iframe
            ref={iframeRef}
            title="Live Preview"
            sandbox="allow-scripts allow-same-origin"
            className="w-full h-full"
          />
        </div>
      </div>
    </>
  );
};
