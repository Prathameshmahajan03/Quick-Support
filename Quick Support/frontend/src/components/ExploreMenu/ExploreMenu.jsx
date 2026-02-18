import React from 'react';
import './ExploreMenu.css'; // Ensure this path is correct
import { menu_list } from '../../assets/assets';

const ExploreMenu = ({category,setCategory}) => {
  return (
    <div className='explore-menu' id='explore-menu'>
     <div>
     <h1>Explore your dream</h1>
     <p className='menu-p'>Just use and return</p>
     </div>
      <p className='explore-menu-text'>
      We will fulfill your dreams, you do not need to buy new items or products at the least cost because we have brought something for you, it is given on rent.      </p>
      <div className="explore-menu-list">
        {menu_list.map((item, index) => (
          <div onClick={()=>setCategory(prev=>prev===item.menu_name?"ALl":item.menu_name)} key={index} className='explore-menu-list-item'>
            <img className={category===item.menu_name?"active":""} src={item.menu_image} alt={item.menu_name} />
            <p>{item.menu_name}</p>
          </div>
        ))}
      </div>
      <hr/>
    </div>
  );
};

export default ExploreMenu;
