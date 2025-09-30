import React, { createContext, useState } from 'react';
import Banner from '../../components/Banner/Banner';
import LawyersList from '../../components/LawyersList/LawyersList';
import { useLoaderData } from 'react-router';
import OurServices from '../../components/OurServices/OurServices';

export const HomeContext = createContext(null);

const Home = () => {

    const lawyersListData = useLoaderData();

    const lawyers = Array.isArray(lawyersListData)
        ? lawyersListData
        : lawyersListData.lawyers || [];

    const [showAll, setShowAll] = useState(false);

    // first 6 lawyers showing :
    const visibleLawyers = showAll ? lawyers : lawyers.slice(0, 6);

    return (
        <div>
            <HomeContext.Provider value={{ visibleLawyers, showAll, setShowAll }}>
                <Banner></Banner >
                <LawyersList></LawyersList>
                <OurServices></OurServices>
            </HomeContext.Provider>
        </div>
    );
};

export default Home;