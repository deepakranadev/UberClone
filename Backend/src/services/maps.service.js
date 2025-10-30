import axios from 'axios'

export const getAddressCoordinate = async (address)=>{

  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1`;

  try {
    
    const response = await axios.get(url,{
      headers:{'User-Agent':'UberCloneApp/1.0 (connectwithdeepakrana@gmail.com)'}
    })

    if(response.data && response.data.length>0){

      const location = response.data[0];
      return{
        ltd:parseFloat(location.lat),
        lng:parseFloat(location.lon)
      }

    }
    else{
      throw new Error("Unable to fetch coordinates")
    }


  } catch (error) {
    console.log(error);
    throw error;
    
  }

}