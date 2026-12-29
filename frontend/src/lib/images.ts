export function imageUrl(source:string,width=640) {
 if(!source) return '';
 try {const url=new URL(source);if(url.hostname==='res.cloudinary.com' && url.pathname.includes('/image/upload/')) return source.replace('/image/upload/',`/image/upload/f_auto,q_auto,c_limit,w_${width}/`);return source;}catch{return '';}
}

/** A room's photo addresses, main photo first, without repeats or placeholders. */
export function roomPhotos(room: { images?: string[]; image?: string }) {
  return [...new Set([...(room.images ?? []), room.image ?? ''])].filter((source) => source && !/placehold/i.test(source)).filter((source) => imageUrl(source));
}
