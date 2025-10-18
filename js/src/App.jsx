
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { recipes_api } from './api';

const App = () => {
  const [page, setPage] = useState(3);
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });

    let controller = new AbortController();

    const fetchRecipes = async () => {
      const data = await recipes_api.get('', {
        params: {
          limit: page,
          page: 1,
        },
      });

      setProducts(data.data.recipes);
    };

    fetchRecipes();

    return () => {
      controller.abort();
    };
  }, [page]);

  const addToFavorites = (newFavarite) => {
    const findProduct = favorites.find((item) => item.id == newFavarite.id);
    if (findProduct) {
      alert('this product is already added');
    } else {
      setFavorites([...favorites, newFavarite]);
    }
  };

  const removeFromFavorites = (id) => {
    if (id) {
      const deletedItem = favorites.filter((item) => item.id !== id);

      setFavorites(deletedItem);
    }
  };

  // const postProduct = async (product) => {
  //   await axios.post('mockapi_url', product);
  // };

  return (
    <div>
      <div className="flex gap-5 p-4 border border-gray-200 fixed">
        <div className="overflow-auto max-h-[900px] flex-1 grid grid-cols-3 gap-3 pb-24">
          {products?.map((product) => {
            return (
              <div
                key={product.id}
                className="w-full min-h-[530px] h-fit rounded-2xl overflow-hidden p-4 shadow-2xl"
              >
                <img
                  src={product.image}
                  alt=""
                  className="object-cover object-center rounded-2xl"
                />
                <h2 className="text-lg font-bold">{product.name}</h2>
                <div className="text-gray-700 font-semibold mt-2 ml-2">
                  <p>{product.cuisine} Food </p>
                  <p>Preporation level: {product.difficulty}</p>
                  <p>Cook Time: {product.cookTimeMinutes} minutes</p>
                  <p>Rating: {product.rating}</p>
                  <p>Review Count: {product.reviewCount}</p>
                  <p>{product.caloriesPerServing} Kcal</p>
                </div>
                <button
                  onClick={() => addToFavorites(product)}
                  className="py-2 font-semibold text-sm bg-blue-500 w-full text-white cursor-pointer rounded-md mt-2"
                >
                  Add to favorites
                </button>
              </div>
            );
          })}
        </div>

        {favorites.length > 0 ? (
          <div className="overflow-auto max-h-[900px] flex-1 grid grid-cols-4 gap-3 pb-24 p-2">
            {favorites?.map((product) => {
              return (
                <div
                  key={product.id}
                  className="flex items-center justify-center flex-col w-full h-fit rounded-2xl overflow-hidden p-4 shadow-2xl"
                >
                  <img
                    src={product.image}
                    alt=""
                    className="object-cover max-w-[100px] object-center rounded-full"
                  />
                  <h2 className="text-base text-center font-bold">
                    {product.name}
                  </h2>
                  <button
                    onClick={() => removeFromFavorites(product.id)}
                    className="py-2 font-semibold text-sm bg-red-500 w-full text-white cursor-pointer rounded-md mt-2"
                  >
                    remove from favorites
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <h1 className="text-4xl text-center flex-1 text-gray-800 mt-12">
            No Favorites Yet
          </h1>
        )}
      </div>

      <div className="backdrop-blur-md flex items-center justify-center w-full h-auto shadow-2xl bg-white/20 fixed bottom-0 border-t border-gray-300">
        <button
          className="bg-green-500 rounded-md text-white border my-6 mx-auto text-xl px-4 py-2 cursor-pointer"
          onClick={() => setPage(page + 3)}
        >
          show more
        </button>
      </div>
    </div>
  );
};

export default App;

// lifecycle
// component -> did mount | did update | will unmount
