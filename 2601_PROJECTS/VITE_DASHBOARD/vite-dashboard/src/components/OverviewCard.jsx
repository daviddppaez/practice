import { Facebook, Twitter, Instagram, Youtube, CircleArrowUp, CircleArrowDown, CircleEllipsis } from 'lucide-react';

const myIconMap = {
    facebook: Facebook,
    twitter: Twitter,
    instagram: Instagram,
    youtube: Youtube
}

const myColorMap = {
    facebook: 'bg-blue-500',
    twitter: 'bg-cyan-500',
    instagram: 'bg-linear-to-r from-yellow-500 to-orange-500',
    youtube: 'bg-red-500'
}

export const OverviewCard = ({user, audience, audienceType, network, today, isUp}) => {

    const IconComponent = myIconMap[network.toLowerCase()]
    const DataComponent = (isUp ? CircleArrowUp : CircleArrowDown)

    return (
        <article className='bg-gray-50 dark:bg-gray-700 grow min-w-75 h-75 text-center hover:brightness-90 dark:hover:brightness-110 cursor-pointer'>
            <div className={`${myColorMap[network.toLowerCase()]} w-full h-2 mb-8`}></div>
            <div className='text-gray-800 dark:text-gray-100 text-sm font-extralight flex justify-center gap-x-2 py-4'>
                <IconComponent className='size-5' />
                <p>{user}</p>
            </div>
            <p className='text-gray-800 dark:text-gray-100 font-extrabold text-7xl'>{audience}</p>
            <p className='text-gray-800 dark:text-gray-100 uppercase text-2xl tracking-[4px]'>{audienceType}</p>
            <div className={`flex justify-center gap-2 mt-8 ${isUp ? 'text-green-500' : 'text-red-500'}`}>
                <DataComponent />
                <p>{`${today}`} hoy</p>
            </div>
        </article>
    )
}

export const OverviewTodayCard = ({network, statsType, stats, porcentaje, isUp}) => {

    const IconComponent = myIconMap[network.toLowerCase()]
    const DataComponent = (isUp ? CircleArrowUp : CircleArrowDown)

    return (
        <article className='bg-gray-50 dark:bg-gray-700 mb-4 w-75 h-37.5 grow p-6 text-center hover:brightness-90 dark:hover:brightness-110 cursor-pointer'>
            <div className='flex justify-between'>
                <p className='dark:text-gray-300 text-gray-600 text-xl'>{statsType}</p>
                <IconComponent className='size-7 text-gray-800 dark:text-gray-100' />
            </div>
            <div className={`flex justify-between content-center gap-2 ${isUp ? 'text-green-500' : 'text-red-500'}`}>
                <p className='text-gray-800 dark:text-gray-100 font-extrabold text-5xl'>{stats}</p>
                <div className='flex justify-between self-end gap-2'>
                    <DataComponent />
                    <p>{porcentaje}</p>
                </div>
            </div>
        </article>
    )
}