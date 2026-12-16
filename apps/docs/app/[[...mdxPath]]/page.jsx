import { useMDXComponents as getMDXComponents } from 'nextra-theme-docs'
import { generateStaticParamsFor, importPage } from 'nextra/pages'

export const generateStaticParams = generateStaticParamsFor('mdxPath')

export async function generateMetadata(props) {
  const params = await props.params
  const { metadata } = await importPage(params.mdxPath)
  return metadata
}

export default async function Page(props) {
  const params = await props.params
  const result = await importPage(params.mdxPath)
  const { default: MDXContent, useTOC: getTOC, metadata, title } = result

  const Wrapper = getMDXComponents().wrapper

  return (
    <Wrapper toc={getTOC?.() ?? []} metadata={metadata} title={title}>
      <MDXContent {...props} params={params} />
    </Wrapper>
  )
}