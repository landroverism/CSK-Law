import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { PiArrowLeft, PiArrowRight } from "react-icons/pi";
import { pageTitle } from "../blog/siteConfig";

export default function NotFound({
  title = "Page not found",
  message = "The page you are looking for may have been moved, unpublished, or never existed.",
  backTo = "/",
  backLabel = "Back to home",
}) {
  return (
    <section className="not-found" aria-labelledby="nf-title">
      <Helmet>
        <title>{pageTitle(title)}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="wrap not-found__inner">
        <p className="not-found__code display" aria-hidden="true">
          404
        </p>
        <h1 className="display display-m" id="nf-title">
          {title}
        </h1>
        <p className="not-found__msg">{message}</p>
        <div className="not-found__actions">
          <Link to={backTo} className="btn btn--black">
            <PiArrowLeft className="btn__icon" aria-hidden="true" />
            {backLabel}
          </Link>
          <Link to="/#contact" className="btn btn--ghost">
            Contact the firm
            <PiArrowRight className="btn__icon" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
