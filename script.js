
$(document).ready(function(){

    function updateDateTime(){
        var now = new Date();
        $('#date').text(now.toLocaleDateString());
        $('#time').text(now.toLocaleTimeString());
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);

    var visitors = Number(localStorage.getItem('alpineVisitors')) || 0;
    visitors++;
    localStorage.setItem('alpineVisitors', visitors);
    $('#visitors').text(visitors);

    $('.detail, .popup-btn').click(function(){

        $('#modalTitle').text($(this).data('title'));
        $('#modalImage').attr('src', $(this).data('image'));
        $('#modalText').text(
            $(this).data('text') || $(this).data('info')
        );

        $('#detailModal').addClass('show');
    });

    $('.close, .close-modal').click(function(){
        $('#detailModal').removeClass('show');
    });

    $('#detailModal').click(function(event){
        if(event.target === this){
            $('#detailModal').removeClass('show');
        }
    });

    $(document).keydown(function(event){
        if(event.key === 'Escape'){
            $('#detailModal').removeClass('show');
        }
    });

});
