$(document).ready(function(){
    $("#btn-hide").on('click',


        $(".liste li:nth-child(2n)").css({"color":"white","background":"pink"})
    )
    $("#btn-show").on('click',function(){
        $(".liste li:nth-child(2n)").show()
    })

    $("#btn-ajouter").click(function(){
        console.log("You clicked this btn")

        $("#title-1").addClass("titre-rouge")

        //$("#title-1").removeClass("titre-rouge")

        //ajouter Attribu
       // $("#lien-1").attr("href","www.lien.com");
        
    })

    $("#btn-modifier").on("click",function(){
        $(".liste li").each(function(){

            if($(this).hasClass('titre-rouge')){
                $(this).removeClass('titre-rouge');
            }
        })

        
        
    })
})