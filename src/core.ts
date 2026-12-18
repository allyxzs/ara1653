
const LADDER: [string, number][] = [["hydrogen atom",0.1],["DNA width",2],["protein",10],["virus",100],["bacterium",1000],["red blood cell",7000],["human hair width",80000],["ant",5000000]];
export function compute(d: Record<string, number>) {
  const size = d.size_nm ?? 50;
  if (!(size > 0)) throw new Error("size_nm must be positive");
  let nearest = LADDER[0];
  for (const item of LADDER) if (Math.abs(Math.log10(item[1]/size)) < Math.abs(Math.log10(nearest[1]/size))) nearest = item;
  const zone = size < 1 ? "atomic" : size <= 100 ? "nanoscale (1-100 nm)" : size < 1000 ? "sub-micron" : "microscale or larger";
  return { size_nm: size, size_um: size/1000, size_m: size/1e9,
    log10_nm: Math.round(Math.log10(size)*1000)/1000, zone,
    nearest_reference: nearest[0], nearest_reference_nm: nearest[1],
    ratio_to_hair: Math.round((80000/size)*10)/10,
    atoms_across_approx: Math.round(size/0.2),
    applications: size<=100 ? ["drug delivery research","sensors","catalysis","coatings"] : ["microscopy","filtration","materials"] };
}

export const DEMO: Record<string, number> = {"size_nm": 50};
