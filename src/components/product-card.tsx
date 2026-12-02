import { ArrowUpRight } from "lucide-react";
import { ComingSoon } from "@/components/coming-soon";

type ProductCardProps = {
  title: string;
  description: string;
  index: number;
};

export function ProductCard({ title, description, index }: ProductCardProps) {
  return (
    <article className={`collection-card collection-card-${index + 1}`}>
      <div className="collection-card-top">
        <span className="collection-index">0{index + 1}</span>
        <ComingSoon />
      </div>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <span aria-hidden="true" className="collection-arrow">
        <ArrowUpRight size={19} />
      </span>
    </article>
  );
}
