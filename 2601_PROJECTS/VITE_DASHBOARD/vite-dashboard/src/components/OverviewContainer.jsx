import data from '../data/data.json'
import { OverviewCard, OverviewTodayCard } from './OverviewCard';

const convertNumber = (i) => {
    if (i >= 10000) {
        i = i / 1000;
        return `${i.toFixed(0)}K`
    } else {
        return i
    }
}

export const OverviewContainer = () => {

    return (
        <div>
        <section className='relative -top-8 flex flex-wrap px-8 gap-8'>
            {
            data.overview.map(i => 
                <OverviewCard
                    key={i.id}
                    user={i.user}
                    audience={convertNumber(i.audience)}
                    audienceType={i.audienceType}
                    network={i.network}
                    today={i.today}
                    isUp={i.isUp}
                />
            )
            }
            
        </section>
        </div>

    )
}

export const OverviewTodayContainer = () => {
    return (
        <div>
        <h3 className='text-3xl px-8 py-4 font-bold dark:text-gray-100'>Vista de hoy</h3>
        <section className='flex flex-wrap px-8 gap-8'>
            {
            data.overviewtoday.map(i => 
                <OverviewTodayCard 
                    key={i.id}
                    network={i.network}
                    statsType={i.statsType}
                    stats={convertNumber(i.stats)}
                    porcentaje={i.porcentaje}
                    isUp={i.isUp}
                />
            )
            }
        </section>
        </div>
    )
}
