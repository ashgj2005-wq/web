 
 

const button = document.querySelector(".start-love-btn");
 const content =document.querySelector(".center-button")
  const back=document.querySelector(".background")
 
button.addEventListener("click",()=>{
  
 back.classList.add("hidden")
 button.classList.add("hidden")

 content.innerHTML=`

     <div class="full-screen-bg"></div>

 <section class="romantic-section">

    <div class="romantic-content">
        <h1 class="glowing-text"> يَا مَن أحبَبتُكِ حُبًا لا يَلقى لَهُ مِثال
البَحرُ يَغرَقُ وأنا اطفُ في حُبٍ لَك أحبَبتُكٍ حُبَّا لو وَضَعتَهُ أمَامَ الْقَمرُ
لَفَاقِ القَمِرُ حُسِنًا
وَلو وَضَعِتَهُ أمام الشَّمسُ لَفاق الشمسَ نورًا</h1>
 
       <span class="love-text">😍🤭بحبك ياشوشو </span>

    
    </div>

</section>
 `
})


 
 
 



/*

   <section class="new-content new">

        <div class="new-image">
            <img src="WhatsApp Image 2026-12-14 at 6.37.06 PM.jpeg" alt="My Special Image">
        </div>

        <div class="message-content">

            <h1>My Beautiful Love ❤️</h1>

            <h2>You Are My Happiness</h2>

            <p>
                You are the most beautiful thing
                that ever happened to me.

                Every day with you is a new reason
                to smile.

                I love you forever ❤️
            </p>

            <div class="decoration">
                Forever & Always
            </div>

        </div>

    </section>
*/ 
 
 
