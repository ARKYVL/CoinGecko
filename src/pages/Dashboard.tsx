import { useEffect, useMemo, useState } from "react";
import { CoinTable } from "../components/coins/CoinTable";
import { CoinTableSkeleton } from "../components/coins/CoinTableSkeleton";
import { ErrorState } from "../components/ui/ErrorState";
import { useCoins } from "../hooks/useCoins"
import { getErrorMessage } from "../utils/errors";
import { useDebounce } from "../hooks/useDebounce";
import { filterCoins, pageCount, pageSlice, sortCoins } from "../utils/helpers";
import { Pagination } from "../components/Pagination";
import type { sortType } from "../types/coin";
import { SearchBar } from "../components/coins/SearchBar";
import { fetchSize } from "../components/coins/constants";


const pageSize: number = 20;


export const Dashboard = () => {


    const [rawSearchText, setRawSearchText] = useState("")
    const [sortKey, setSortKey] = useState<sortType>("market_cap_rank")
    const [sortAsc, setSortAsc] = useState(true)
    const [currPage, setCurrPage] = useState(1)
    const debouncedSearch = useDebounce(rawSearchText)

    const { data, isLoading, isError, error, refetch } = useCoins({ perPage: fetchSize });

        useEffect(()=>{setCurrPage(1)},[debouncedSearch])



    const filteredSearch = useMemo(() => {
        if (data == null) return [];
        return filterCoins(data, debouncedSearch)
    }, [data, debouncedSearch])

    const sortedList = useMemo(() => { return sortCoins(filteredSearch, sortKey, sortAsc) }, [filteredSearch, sortAsc, sortKey])
    const slicedList = useMemo(() => { return pageSlice(sortedList, currPage, pageSize) }, [sortedList, currPage])
    const totalPages = pageCount(filteredSearch.length, pageSize)


    const sortHandler = (sortKeyArg: sortType) => {
        if (sortKey === sortKeyArg) setSortAsc(prev => !prev)
        else {
            setSortKey(sortKeyArg)
            if( ["current_price","market_cap_rank","name"].includes(sortKeyArg)) setSortAsc(true)
            else if(["price_change_percentage_24h","total_volume","market_cap"].includes(sortKeyArg)) setSortAsc(false)
        }
        setCurrPage(1)
    }


    if (isLoading) return <div><CoinTableSkeleton rows={pageSize}/></div>
    if (isError) return (
        <ErrorState message={getErrorMessage(error)} onRetry={() => refetch()} />
    )
    if (!data) return null



    return (
        <div className="flex flex-col justify-center align-middle  ">
            Market
            <SearchBar value={rawSearchText} onChange={setRawSearchText} />
            {filteredSearch.length>0 && <CoinTable coins={slicedList} asc={sortAsc} sortKey={sortKey} onSort={() =>sortHandler(sortKey)} />}
            <Pagination page={currPage} totalPages={totalPages} onPageChange={setCurrPage} />
        </div>
    )
}
