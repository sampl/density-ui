export default function AvatarCatalogExample() {
  // The interactive Avatar waits for image loading in the browser.
  return (
    <span>
      <span className="dn-base-ui-avatar" data-dn-radius="full">
        <img
          alt="Sam Pierce Lolla"
          className="dn-base-ui-avatar-image"
          src="/images/authors/sampl.webp"
        />
      </span>
    </span>
  );
}
