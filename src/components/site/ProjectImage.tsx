import type { ProjectImage as ProjectImageData } from "@/data/content";

const dimensions: Record<ProjectImageData["format"], { width: number; height: number }> = {
  desktop: { width: 1600, height: 1000 },
  mobile: { width: 900, height: 1600 },
  feature: { width: 1200, height: 900 },
};

export function ProjectImage({
  image,
  placement,
  eager = false,
}: {
  image: ProjectImageData;
  placement: "card" | "feature" | "gallery";
  eager?: boolean;
}) {
  const size = dimensions[image.format];

  return (
    <figure className={`project-image project-image-${image.format} project-image-${placement}`}>
      <div className="project-image-frame">
        {image.src ? (
          <img
            src={image.src}
            alt={image.alt}
            width={size.width}
            height={size.height}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
          />
        ) : (
          <div className="project-image-placeholder" role="img" aria-label={image.alt}>
            <span>Image placeholder</span>
          </div>
        )}
      </div>
      <figcaption>{image.label}</figcaption>
    </figure>
  );
}
