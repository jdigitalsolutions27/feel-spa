import { Icon } from "@/components/icons";
import { IconName } from "@/types/site";

type ServiceCardProps = {
  name: string;
  duration: string;
  bestFor: string;
  startingPrice: string;
  description: string;
  icon: IconName;
};

export function ServiceCard({
  name,
  duration,
  bestFor,
  startingPrice,
  description,
  icon,
}: ServiceCardProps) {
  return (
    <article className="card h-full p-6">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-brand">
        <Icon name={icon} className="h-6 w-6" />
      </div>
      <h3 className="text-2xl font-semibold text-foreground">{name}</h3>
      <p className="mt-3 text-sm text-[#605754]">{description}</p>
      <dl className="mt-5 space-y-2 text-sm">
        <div className="flex items-start justify-between gap-3 border-b border-line pb-2">
          <dt className="font-semibold text-[#4b413c]">Duration</dt>
          <dd className="text-right text-[#625954]">{duration}</dd>
        </div>
        <div className="flex items-start justify-between gap-3 border-b border-line pb-2">
          <dt className="font-semibold text-[#4b413c]">Best for</dt>
          <dd className="text-right text-[#625954]">{bestFor}</dd>
        </div>
        <div className="flex items-start justify-between gap-3">
          <dt className="font-semibold text-[#4b413c]">Price</dt>
          <dd className="text-right font-semibold text-brand">{startingPrice}</dd>
        </div>
      </dl>
    </article>
  );
}
