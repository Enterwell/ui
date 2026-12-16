import { parse as parseJsDoc } from "comment-parser";
import { Mdx } from "./Mdx";
import type { PropsWithChildren } from "react";
import hooksApi from "@enterwell/react-hooks/api";
import uiApi from "@enterwell/react-ui/api";
import muiHooksApi from "@enterwell/react-mui-hooks/api";

/**
 * Supported library badge types.
 */
type Library = "MUI" | "MUI X" | "MUI X Pro";

const libraryDefinitions: Record<Library, string> = {
  MUI: "https://mui.com/material-ui/",
  "MUI X": "https://mui.com/x/introduction/",
  "MUI X Pro": "https://mui.com/x/introduction/licensing/#pro-plan",
};

type ComponentDocsProps = {
  name: string;
  libraries?: Library[];
};

type ComponentSource = PropsWithChildren<{
  package: string;
  directory: string;
  name: string;
}>;

const api = [
  ...(hooksApi.members.find((m) => m.kind === "EntryPoint")?.members ?? []),
  ...(uiApi.members.find((m) => m.kind === "EntryPoint")?.members ?? []),
  ...(muiHooksApi.members.find((m) => m.kind === "EntryPoint")?.members ?? []),
];

function componentMember(name: string) {
  return api?.find((m) => m.name === name);
}

function componentComment(name: string) {
  const member = componentMember(name);
  const comments = member ? parseJsDoc(member.docComment) : undefined;
  return comments?.at(0);
}

export function ComponentDescription({ name, libraries }: ComponentDocsProps) {
  const comment = componentComment(name);
  const { description } = comment || {};

  return (
    <div>
      <Mdx>{description}</Mdx>
      {libraries && libraries.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {libraries.map((lib) => (
            <a key={lib} href={libraryDefinitions[lib]} className="library-badge">
              {lib}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export function ComponentParameters({ name }: ComponentDocsProps) {
  const member = componentMember(name);
  const comment = componentComment(name);
  // API Extractor emits an empty destructuring entry followed by the typed input.
  const params =
    member?.parameters
      ?.filter(({ parameterTypeTokenRange: range }) => range.startIndex < range.endIndex)
      .map((param) => {
        const name =
          param.parameterName === "input" && comment?.tags.some((tag) => tag.name === "props")
            ? "props"
            : param.parameterName;
        return {
          name,
          description: comment?.tags
            .find((tag) => tag.tag === "param" && tag.name === name)
            ?.description.replace(/^-\s*/, ""),
          optional: param.isOptional,
          type: member.excerptTokens
            .slice(param.parameterTypeTokenRange.startIndex, param.parameterTypeTokenRange.endIndex)
            .map((token) => token.text)
            .join(""),
        };
      }) ?? [];

  const range = member?.returnTypeTokenRange;
  const returns =
    range &&
    member.excerptTokens
      .slice(range.startIndex, range.endIndex)
      .map((token) => token.text)
      .join("");
  const tag = comment?.tags.find((tag) => tag.tag === "returns");
  if (returns && returns !== "void") {
    params.push({
      name: "Returns",
      type: returns,
      optional: false,
      description: [tag?.name, tag?.description].filter(Boolean).join(" "),
    });
  }

  if (!params.length) return <p>See the source below for the full type signature.</p>;
  return (
    <dl className="parameters">
      {params.map((param) => (
        <div key={param.name}>
          <dt>
            {param.name}
            {param.optional && "?"}
          </dt>
          <dd>
            <code>{param.type}</code>
            <Mdx>{param.description}</Mdx>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ComponentSource({ children }: ComponentSource) {
  return <div data-pagefind-ignore>{children}</div>;
}
