const seal = document.querySelector(".seal");
const informationBox = document.getElementById("information-box");
const boxTitle = document.getElementById("title");
const boxDescription = document.getElementById("description");

const cursorAreaHolder = document.getElementById('cursor-area-holder');

document.addEventListener("mousemove", (e) => {
    const rect = seal.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    seal.style.setProperty("--x", `${mouseX}px`);
    seal.style.setProperty("--y", `${mouseY}px`);

    document.body.style.setProperty("--x", `${e.clientX}px`);
    document.body.style.setProperty("--y", `${e.clientY}px`);
});

const cursorAreas = [
    {
        header: 'Pea Sized Brain',
        description: 'This is its silly lil brain, there isnt many thoughts happening up there',
        top: 7,
        left: 42,
        width: 13,
        height: 10,
        debugColor: 'pink'
    },
    {
        header: 'Biggggg Stomach',
        description: 'Hes got a big stomach to fill up, look at it, its so empty',
        top: 50,
        left: 20,
        width: 64,
        height: 30,
        debugColor: 'transparent'
    },
    {
        header: 'Fishy',
        description: 'Ooh, he ate and caught it himself!!! Be prouf of him :D',
        top: 65,
        left: 40,
        width: 15,
        height: 10,
        debugColor: 'blue'
    },
    {
        header: 'Pufferfish',
        description: 'Was harder to catch, and it did hurt to bite tho D:',
        top: 51,
        left: 53,
        width: 15,
        height: 14,
        debugColor: 'blue'
    },
    {
        header: 'Smol Fishy',
        description: 'It was just learning how to swim... is my seal a psycho killer? it tried to run run away',
        top: 65,
        left: 65,
        width: 5,
        height: 5,
        debugColor: 'blue'
    },
    {
        header: 'Heart',
        description: 'Hes got a big heart and he loves you <3',
        top: 35,
        left: 25,
        width: 15,
        height: 15,
        debugColor: 'yellow'
    },
];

cursorAreas.forEach((e) => {
    const area = document.createElement('div');
    area.className = 'cursor-area';
    area.style.top = `${e.top}%`;
    area.style.left = `${e.left}%`;
    area.style.width = `${e.width}%`;
    area.style.height = `${e.height}%`;
    //area.style.backgroundColor = `${e.debugColor}`;
    area.style.backgroundColor = `transparent`;

    area.addEventListener('mouseenter', () => {
        boxTitle.innerHTML = e.header;
        boxDescription.innerHTML = e.description;
        informationBox.classList.add("active");
    });

    area.addEventListener('mouseleave', () => {
        informationBox.classList.remove("active");
    });

    cursorAreaHolder.appendChild(area);
});