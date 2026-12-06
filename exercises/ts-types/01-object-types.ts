// 1a. Eén film. Kijk in data.ts naar duneJson en oppenheimerJson: welke velden zijn er,
//     en welk type heeft elk veld? Let goed op poster_path.
//     Vervang unknown door een object-type.
export type Movie = unknown;

// 1b. Het soort media in je app. Alleen 'movie' of 'serie' mag, geen andere string.
export type MediaType = unknown;

// 1c. Een kaartje in een rij: id (getal), title (tekst), type (gebruik MediaType)
//     en een OPTIONEEL veld subtitle (tekst). Niet elk kaartje heeft een subtitle.
export type MediaCard = unknown;
