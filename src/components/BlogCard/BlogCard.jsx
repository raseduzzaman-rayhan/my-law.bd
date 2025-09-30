import React from 'react';
import { MdOutlineEditNote } from 'react-icons/md';

const BlogCard = ({ blog }) => {
    const { id, question, answerEnglish, answerBangla, dateAdded } = blog;
    return (
        < div className="join join-vertical w-full bg-base-100" >
            <div className="collapse collapse-arrow join-item border border-base-300">
                <input type="checkbox" />
                <div className="collapse-title font-semibold">
                    <span className='text-red-400'>Question No.{id} :- </span>{question}
                </div>
                <div className="collapse-content text-sm">
                    <div className="bg-white">
                        <div className="border-b-2 border-dashed border-blue-100 pb-3">
                            <h1 className='text-green-500 font-semibold text-md '>Answer in English : </h1>
                            <h3 className='text-gray-500 mt-1.5 font-mono'>{answerEnglish}</h3>
                        </div>
                        <div className="border-b-2 border-dashed border-blue-100 py-3">
                            <h1 className='text-green-500 font-semibold text-md hind-siliguri '>বাংলা উত্তরঃ  </h1>
                            <h3 className='text-gray-500 mt-1.5 hind-siliguri'>{answerBangla}</h3>
                        </div>
                        <div className="border-b-2 border-dashed border-blue-100 py-2">
                            <p className='flex items-center gap-2'>
                                <MdOutlineEditNote size={30} className='text-green-500' />
                                <span className='text-gray-500 font-mono'>Added at <span className='text-red-400'> {dateAdded}</span></span>
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </div >
    );
};

export default BlogCard;