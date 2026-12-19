/**
 * Renders a structured data block.
 *
 * The JSON goes in as a string rather than as children so that React does not
 * escape the quotes: a script tag's contents are not HTML, and an escaped
 * &quot; makes the block unparseable to every crawler that reads it.
 */
export default function JsonLd({ schema }: { schema: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
