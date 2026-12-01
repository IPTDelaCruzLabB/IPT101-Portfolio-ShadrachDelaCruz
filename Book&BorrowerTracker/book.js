const book = {
    title: "The Little Prince",
    author: "Antoine de Saint-Exupery",
    year: 1943,
    status: "Borrowed",

    getBookInfo: function() {
        return `${this.title} by ${this.author} (${this.year}) - Status: ${this.status}`;
    }
};

export { book };
