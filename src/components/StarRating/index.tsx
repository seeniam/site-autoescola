import { Star } from "phosphor-react";

type StarRatingProps = {
  rating: number;
};

export default function StarRating({ rating }: StarRatingProps) {
  const filledStars = Math.floor(rating);

  return (
    <div className="flex space-x-1">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={20}
          weight={i < filledStars ? "fill" : "regular"}
          className="text-primary"
        />
      ))}
    </div>
  );
}
