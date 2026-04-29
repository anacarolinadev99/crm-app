export function getFormattedDate() {
    const date = new Date();
    const [year, month, day] = [
        date.getFullYear(),
        date.getMonth() + 1,
        date.getDate(),
    ];
    const month2Digits = String(month).length < 2 ? `0${month}` : month;
    const day2Digits = String(day).length < 2 ? `0${day}` : day;
    const formattedDate = `${year}-${month2Digits}-${day2Digits}`;
    return formattedDate;
}

export function filterList(searchInput, filterSelected, clientList) {
    let filteredList = [];

    if (searchInput === '') {
        if (filterSelected === 'all') {
            filteredList = clientList;
        } else {
            filteredList = clientList.filter(
                (client) => client.status === filterSelected,
            );
        }
    } else {
        if (searchInput.includes('@')) {
            if (filterSelected === 'all') {
                filteredList = clientList.filter((client) =>
                    client.email
                        .toLowerCase()
                        .includes(searchInput.trim().toLowerCase()),
                );
            } else {
                filteredList = clientList.filter(
                    (client) =>
                        client.email
                            .toLowerCase()
                            .includes(searchInput.trim().toLowerCase()) &&
                        client.status === filterSelected,
                );
            }
        } else {
            if (filterSelected === 'all') {
                filteredList = clientList.filter((client) =>
                    client.name
                        .toLowerCase()
                        .includes(searchInput.trim().toLowerCase()),
                );
            } else {
                filteredList = clientList.filter(
                    (client) =>
                        client.name
                            .toLowerCase()
                            .includes(searchInput.trim().toLowerCase()) &&
                        client.status === filterSelected,
                );
            }
        }
    }

    return filteredList;
}

export function orderList(clientList) {
    const orderedList = [...clientList].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    );
    return orderedList;
}
