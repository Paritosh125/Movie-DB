const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white text-center p-4 mt-10">
            &copy; {new Date().getFullYear()} MovieDB. All rights reserved.
        </footer>
    );
};

export default Footer;
