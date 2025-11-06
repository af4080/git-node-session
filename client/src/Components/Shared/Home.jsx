import React from 'react';

const Home = () => {
  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      gap: '20px', 
      minHeight: '90vh', 
      flexWrap: 'wrap', 
      padding: '20px' 
    }}>
      <img src='http://localhost:1234/about.png' alt="about" style={{ 
        height: 'auto', 
        maxWidth: '100%', 
        flex: '1 1 300px' ,
      }} />
      <div style={{ 
        flex: '1 1 300px', 
        fontSize: '22px', 
        maxWidth: '600px' 
      }}>
        <div style={{ position: 'relative', width: '100%' }}>
          <h1 style={{ fontSize: '2.5em', position: 'relative', zIndex: '1' }}>About us</h1>
          <img src='http://localhost:1234/kav.png' alt="description" style={{ 
            height: '25px', 
            position: 'absolute', 
            top: '65px', 
            left: '-20px', 
            zIndex: '0' 
          }} />
        </div>
        <p style={{ fontSize: '1.2em' }}>About
          The Big Bite dairy restaurant chain was founded in Jerusalem in 2000 by a third-generation restaurateur, driven by a vision to provide a complete culinary experience for the Haredi family and the wider public – in a warm atmosphere and under strict kosher supervision.
          From day one, Big Bite has been committed to values of outstanding service, uncompromising quality, and meticulous attention to detail – and our thousands of loyal customers are a testament to that.
          Our diverse menu features the very best of Italian and dairy cuisine: a wide selection of pizzas and pastas, specialty pastries, fresh salads, sandwiches, toasts, rich desserts, and a variety of hot and cold beverages.
          Today, the chain operates two branches – in Jerusalem and Beit Shemesh – and continues to grow, with a vision of bringing our experience to families across the country.
          We’re here to serve you with heart – and a taste that will keep you coming back for more.</p>
      </div>
    </div>
  );
}

export default Home;












// import React from 'react';
// const Home = () => {
//   return (
//     <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '45px', minHeight: '90vh' ,flexWrap:'wrap'}}>
//       <img src='../about.png' alt="about" style={{ height: '700px' }} />
//       <div style={{ width: '30vw', fontSize: '22px' }}>
//         <div style={{ position: 'relative' ,width:'100%'}}>
//           <h1 style={{ fontSize: '50px', position: 'relative', zIndex: '1' }}>About us</h1>
//           <img src='kav.png' alt="descriaption" style={{ height: '25px', position: 'absolute', top: '45px', left: '-20px', zIndex: '0' }} />
//         </div>
//         <p style={{ fontSize: '25px' }}>About
//           The Big Bite dairy restaurant chain was founded in Jerusalem in 2000 by a third-generation restaurateur, driven by a vision to provide a complete  culinary experience for the Haredi family and the wider public – in a warm atmosphere and under strict kosher supervision.
//           From day one, Big Bite has been committed to values of outstanding service, uncompromising quality, and meticulous attention to detail – and our thousands of loyal customers are a testament to that.
//           Our diverse menu features the very best of Italian and dairy cuisine: a wide selection of pizzas and pastas, specialty pastries, fresh salads, sandwiches, toasts, rich desserts, and a variety of hot and cold beverages.
//           Today, the chain operates two branches – in Jerusalem and Beit Shemesh – and continues to grow, with a vision of bringing our experience to families across the country.
//           We’re here to serve you with heart – and a taste that will keep you coming back for more.</p>
//       </div>
//     </div>
//   )
// }

// export default Home