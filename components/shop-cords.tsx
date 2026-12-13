import type { ReactNode } from "react";
import { AmazonLink } from "@/components/amazon-link";
import { cordPickAwgs, cordPickGrid, products, selectProducts } from "@/lib/affiliates";
import type { Awg } from "@/lib/cords";

export function ShopBuyLine({
  awg,
  lengthFt,
  children,
  after,
  className,
  linkLabel,
}: {
  awg: 10 | 12;
  lengthFt: 50 | 100;
  children: ReactNode;
  after?: ReactNode;
  className?: string;
  linkLabel?: string;
}) {
  const product = products.find((item) => item.awg === awg && item.lengthFt === lengthFt);
  if (!product) return null;

  return (
    <p className={className ? `buy-line ${className}` : "buy-line"}>
      {linkLabel ? (
        <>
          {children}{" "}
          <AmazonLink asin={product.asin} label={product.label}>{linkLabel}</AmazonLink>.
        </>
      ) : (
        <AmazonLink asin={product.asin} label={product.label}>
          {children}
        </AmazonLink>
      )}
      {after ? <> {after}</> : null}
    </p>
  );
}

function LengthAwgTable() {
  const rows = cordPickGrid();

  return (
    <>
      <p className="shop-intro">
        Verified cords open their Amazon product page. Every other cell searches Amazon for that
        length and gauge.
      </p>
      <div className="table-scroll">
        <table>
          <caption className="sr-only">Extension cords by length and AWG. Links open Amazon.</caption>
          <thead>
            <tr>
              <th scope="col">Length</th>
              {cordPickAwgs.map((awg) => (
                <th key={awg} scope="col">
                  {awg} AWG
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0].lengthFt}>
                <th scope="row">{row[0].lengthFt} ft</th>
                {row.map((cell) => (
                  <td key={cell.awg}>
                    <AmazonLink compact href={cell.href} asin={cell.asin ?? undefined} label={cell.label}>
                      {cell.awg} AWG
                    </AmazonLink>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export function CordSearch({ search }: { search: { label: string; href: string } }) {
  return (
    <div className="shop-row">
      <div>
        <p className="shop-label">{search.label}</p>
        <p className="shop-spec">
          No verified product for this combination. Check the gauge, length, plug and
          marked amp rating on the listing. Search results can include other sizes.
        </p>
      </div>
      <AmazonLink href={search.href} label={search.label} />
    </div>
  );
}

export function ShopCords({
  pick,
  lengthFt,
  heading = "Shop outdoor cords",
  lengthByAwg = false,
}: {
  pick?: Awg;
  lengthFt?: 25 | 50 | 100;
  heading?: string;
  lengthByAwg?: boolean;
}) {
  const selection = selectProducts({ pick, lengthFt });

  return (
    <section className="shop-panel" id="shop-cords">
      <h2>{heading}</h2>
      <p className="shop-intro">
        {selection.search
          ? "This link opens an Amazon search, not a specific product."
          : "Confirm the selected size and rating on Amazon before ordering."}{" "}
        We may earn a commission from qualifying purchases.
      </p>
      {lengthByAwg ? <LengthAwgTable /> : null}
      {selection.search ? <CordSearch search={selection.search} /> : (
        <ul className="shop-list">
          {selection.products.map((product) => (
            <li key={product.asin} className="shop-row">
              <div>
                <p className="shop-label">{product.label}</p>
                <p className="shop-spec">
                  {product.awg} AWG · {product.lengthFt} ft · {product.jacket}
                </p>
                {product.note ? <p className="shop-row-note">{product.note}</p> : null}
              </div>
              <AmazonLink asin={product.asin} label={product.label} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
