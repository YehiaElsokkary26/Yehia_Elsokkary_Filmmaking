/** Film grain plus a drifting orange light leak. Place inside a `relative overflow-hidden` box. */
export default function Texture({ leak = true }: { leak?: boolean }) {
  return (
    <>
      {leak && <div className="leak" aria-hidden="true" />}
      <div className="grain" aria-hidden="true" />
    </>
  );
}
