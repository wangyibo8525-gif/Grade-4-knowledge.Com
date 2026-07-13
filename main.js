let currentPage = 1;
const totalPage = 2;

function playSound(){
  const s = document.getElementById('pageSound');
  s.currentTime = 0;
  s.play().catch(()=>{});
}

function updatePage(){
  playSound();
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(`page${currentPage}`).classList.add('active');
  
  document.getElementById('prev').disabled = currentPage === 1;
  document.getElementById('next').disabled = currentPage === totalPage;
  document.getElementById('indicator').textContent = `${currentPage} / ${totalPage}`;
}

function goPrev(){
  if(currentPage > 1){
    currentPage--;
    updatePage();
  }
}

function goNext(){
  if(currentPage < totalPage){
    currentPage++;
    updatePage();
  }
}
