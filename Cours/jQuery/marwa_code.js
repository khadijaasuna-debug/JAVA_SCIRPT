$(document).ready(function(){

    $("#btn-ajouter").click(function(){
        console.log("You clicked this btn");

        $("#titre-1").addClass("titre-rouge");

        // $("#titre-1").removeClass("titre-rouge");
    });


    $("#btn-modifier").on("click", function(){

        $(".liste").each(function(){

            if($(this).hasClass('titre-rouge')){
                $(this).removeClass('titre-rouge');
            }

        });

    });


    document.getElementById("btn-hide").addEventListener('click', function(){

        $(".liste li:nth-child(2n)")
        .css({
            "color":"red",
            "backgroundColor":"aqua"
        })
        .hide();

    });


    document.getElementById("btn-show").addEventListener('click', function(){

        $(".liste li:nth-child(2n)").show();

    });


    $('#btn-1').click(function(){
        alert("you clicked the btn 1");
    });


    $('#btn-1').on('click', function(){

        $('#paragraph-1').show();

    });


    $('#btn-2').dblclick(function(){

        $('#paragraph-1').toggle();

    });


    $('#btn-2').hover(

        function(){
            $('#paragraph-1').show();
        },

        function(){
            $('#paragraph-1').hide();
        }

    );

});