const PirateBay = require('thepiratebay');
module.exports = async (mediaName) => {
    const torrentDtails = await PirateBay.search(mediaName, {
        category: 'all',    // default - 'all' | 'all', 'audio', 'video', 'xxx',
                            //                   'applications', 'games', 'other'
                            //
                            // You can also use the category number:
                            // `/search/0/99/{category_number}`
        filter: {
          verified: false    // default - false | Filter all VIP or trusted torrents
        },
        page: 0,            // default - 0 - 99
        orderBy: 'leeches', // default - name, date, size, seeds, leeches
        sortBy: 'desc'      // default - desc, asc
      })
      console.log(torrentDtails);
      return torrentDtails[0].magnetLink;
}