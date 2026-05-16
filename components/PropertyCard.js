export default function PropertyCard({ data }) {
  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
        <img 
          src={data.image} 
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" 
          alt={data.title} 
        />
        <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full font-bold text-sm shadow-md text-slate-900">
          ${data.price}/night
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-lg font-bold text-slate-900">{data.title}</h3>
        <p className="text-slate-500">{data.location}</p>
      </div>
    </div>
  );
}