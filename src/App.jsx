import axios from 'axios'
import { useEffect, useEffectEvent, useState } from 'react';

const App = () => {

  const [userData, setUserData] = useState([])

  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`);
    setUserData(response.data);
  }

  useEffect(() => {
    getData()
  }, [index])

  let printUserData = <h3 className='absolute text-gray-300 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl'>
    Loading...
  </h3>;
  if (userData.length > 0) {
    printUserData = userData.map((user, idx) => {
      return <div className='p-3 w-60 flex justify-center' key={idx} >
        <a href={user.url} target='_blank'>
          <img className='rounded-2xl h-45 w-45 object-cover bg-amber-50' src={user.download_url} alt={'Image by ' + user.author} />
          <h1 className='text-white text-xl text-center pt-2'>{user.author}</h1>
        </a>
      </div>;
    });
  }


  return (
    <div className='bg-black h-screen'>
      <div className="flex flex-wrap h-[90%] justify-center text-white text-2xl p-5">
        {printUserData}
      </div>
      <div className="flex justify-center gap-5 text-2xl text-white">
        <button
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1)
              setUserData([]);
            }
          }}
          className='active:scale-90 cursor-pointer bg-amber-500 text-white px-5 py-2 rounded-3xl'
        >
          Prev
        </button>
        <h3>Page {index}</h3>
        <button
          onClick={() => {
            setIndex(index + 1)
            setUserData([]);
          }}
          className='active:scale-90 cursor-pointer bg-amber-500 text-white px-5 py-2 rounded-3xl'
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App