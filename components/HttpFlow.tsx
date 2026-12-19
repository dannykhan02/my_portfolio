import { IconBrowser, IconDatabase, IconServer2 } from "@tabler/icons-react";

// How one page load travels: browser -> API -> database, and back.
// The text labels are decorative; the caption describes the whole exchange for screen readers.
export default function HttpFlow() {
  return (
    <figure className="http" aria-labelledby="http-title http-caption">
      <h3 className="http-title" id="http-title">
        How a request travels
      </h3>
      <div className="http-flow" aria-hidden="true">
        <div className="http-node http-browser">
          <span className="http-node-head">
            <IconBrowser size={20} stroke={1.6} />
            Browser
          </span>
          <span className="http-window">
            <span className="http-bar" />
            <span className="http-row r1" />
            <span className="http-row r2" />
            <span className="http-row r3" />
          </span>
        </div>

        <div className="http-link">
          <span className="http-msg out m-req">GET /api/orders</span>
          <span className="http-pkt p-req" />
          <span className="http-wire" />
          <span className="http-pkt p-res" />
          <span className="http-msg back m-res">200 OK, JSON</span>
        </div>

        <div className="http-node http-server">
          <span className="http-node-head">
            <IconServer2 size={20} stroke={1.6} />
            Laravel API
          </span>
          <span className="http-led" />
          <span className="http-sub">checks the session, runs the query</span>
        </div>

        <div className="http-link">
          <span className="http-msg out m-query">SELECT orders</span>
          <span className="http-pkt p-query" />
          <span className="http-wire" />
          <span className="http-pkt p-rows" />
          <span className="http-msg back m-rows">rows</span>
        </div>

        <div className="http-node http-db">
          <span className="http-node-head">
            <IconDatabase size={20} stroke={1.6} />
            PostgreSQL
          </span>
          <span className="http-disk" />
        </div>
      </div>
      <figcaption id="http-caption">
        The browser asks the API for orders, the API checks the session and queries the database, and the rows travel back as
        JSON that the page turns into a list.
      </figcaption>
    </figure>
  );
}
