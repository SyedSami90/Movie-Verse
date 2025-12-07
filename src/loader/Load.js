export const ComingSoon = async () => {
    const res = await fetch('https://api.themoviedb.org/3/movie/upcoming?api_key=72e0fb7c198e3656ea6f748a44883ecd')
    if (!res.ok) throw new Error('Unable to fetch data')
    const data = await res.json()
    console.log(res)
    console.log(data)
    return data
}

export const Trending = async () => {
    const res = await fetch('https://api.themoviedb.org/3/trending/movie/day?api_key=72e0fb7c198e3656ea6f748a44883ecd')
    if (!res.ok) throw new Error('Unable to fetch data')
    return res.json()  
}


export const TopRated = async () => {
    const res = await fetch('https://api.themoviedb.org/3/movie/top_rated?api_key=72e0fb7c198e3656ea6f748a44883ecd')
    if (!res.ok) throw new Error('Unable to fetch data')
    return res.json()
}

export const Details = async ({params}) => {
    const res = await fetch (`https://api.themoviedb.org/3/movie/${params.id}?api_key=72e0fb7c198e3656ea6f748a44883ecd`)
    if (!res.ok) throw new Error('Unable to fetch data')
    return res.json()
}



