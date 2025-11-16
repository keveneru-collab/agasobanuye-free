const menuItems = document.querySelectorAll('.menu li');
const tabContents = document.querySelectorAll('.tab-content');
const jobList = document.getElementById('jobList');
const myJobTableBody = document.querySelector('#myJobTable tbody');
const newJobForm = document.getElementById('newJobForm');

let jobs = [
    { title: 'Follow On Twitter', category: 'Twitter Followers', unit: 20, time: '15 mins', offeredBy: 'Rahat Sagor', date: '2nd October, 2025', price: '$1.00', status: 'Pending' },
    { title: 'Subscribe Youtube Channel', category: 'Youtube Subscriber', unit: 100, time: '15 mins', offeredBy: 'Luster Queen', date: '10th June, 2025', price: '$1.00', status: 'Pending' }
];

let myJobs = [];

function renderJobs() {
    jobList.innerHTML = '';
    jobs.forEach(job => {
        const div = document.createElement('div');
        div.className = 'job-card';
        div.innerHTML = `
            <div>
                <p><strong>${job.title}</strong></p>
                <p>Category: ${job.category}</p>
                <p>Time: ${job.time}</p>
                <p>Offered By: ${job.offeredBy}</p>
                <p>Date: ${job.date}</p>
            </div>
            <div>
                <p><strong>${job.price}</strong></p>
                <button>Detail</button>
            </div>
        `;
        jobList.appendChild(div);
    });
}

function renderMyJobs() {
    myJobTableBody.innerHTML = '';
    myJobs.forEach(job => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${job.title}</td>
            <td>${job.price}</td>
            <td>${job.unit}</td>
            <td>${job.date}</td>
            <td>${job.status}</td>
            <td><button>View</button></td>
        `;
        myJobTableBody.appendChild(row);
    });
}

menuItems.forEach(item => {
    item.addEventListener('click', () => {
        menuItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        tabContents.forEach(tab => tab.classList.remove('active'));
        document.getElementById(item.dataset.menu).classList.add('active');
    });
});

newJobForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newJob = {
        title: document.getElementById('jobTitle').value,
        category: document.getElementById('categorySelect').value,
        unit: parseInt(document.getElementById('jobAmount').value) || 1,
        time: document.getElementById('jobTime').value + ' mins',
        offeredBy: 'Admin',
        date: new Date().toLocaleDateString(),
        price: '$' + document.getElementById('jobPrice').value,
        status: 'Pending'
    };
    jobs.unshift(newJob);
    myJobs.unshift(newJob);
    renderJobs();
    renderMyJobs();
    newJobForm.reset();
    document.querySelector('[data-menu="My Jobs"]').click();
});

document.getElementById('refreshJobs').addEventListener('click', () => {
    renderMyJobs();
});

document.getElementById('allFilter').addEventListener('click', () => {
    renderMyJobs();
});

document.getElementById('latestFilter').addEventListener('click', () => {
    renderMyJobs(); // For simplicity, same as all; sorting can be added later
});

renderJobs();
renderMyJobs();
